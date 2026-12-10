use anyhow::Result;
use serde::{Deserialize, Serialize};

use crate::words::Word;

/// The file's header decides it, see `model_file::inspect`.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Runtime {
    #[default]
    Whisper,
}

impl Runtime {
    pub const ALL: [Runtime; 1] = [Runtime::Whisper];

    pub fn name(self) -> &'static str {
        match self {
            Runtime::Whisper => "whisper",
        }
    }

    pub fn capabilities(self) -> Capabilities {
        match self {
            Runtime::Whisper => Capabilities { word_times: true, language_detection: true, gpu: true },
        }
    }
}

impl std::str::FromStr for Runtime {
    type Err = String;

    fn from_str(name: &str) -> Result<Runtime, String> {
        Runtime::ALL.into_iter().find(|r| r.name() == name).ok_or_else(|| format!("unknown runtime {name}"))
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct Capabilities {
    pub word_times: bool,
    pub language_detection: bool,
    pub gpu: bool,
}

#[derive(Default)]
pub struct Decoded {
    pub text: String,
    pub words: Vec<Word>,
}

pub trait Recognizer {
    fn runtime(&self) -> Runtime;
    fn device(&self) -> &str;
    fn device_name(&self) -> Option<&str>;
    fn is_multilingual(&self) -> bool;
    fn line_bounds(&self, language: &str) -> (f32, f32);
    fn detect_language(&mut self, samples: &[f32]) -> Result<Vec<(String, f32)>>;
    /// Word times count from the start of the recording, not of the line.
    fn transcribe(&mut self, samples: &[f32], language: &str, start: f64, end: f64) -> Result<Decoded>;
}

pub fn rank_languages(probes: &[Vec<(String, f32)>], count: usize) -> Vec<(String, f32)> {
    let mut sums: Vec<(String, f32)> = Vec::new();
    for probe in probes {
        for (code, probability) in probe {
            match sums.iter_mut().find(|(c, _)| c == code) {
                Some((_, sum)) => *sum += probability,
                None => sums.push((code.clone(), *probability)),
            }
        }
    }
    let mut ranked: Vec<(String, f32)> = sums.into_iter().map(|(code, sum)| (code, sum / probes.len() as f32)).collect();
    ranked.sort_by(|a, b| b.1.total_cmp(&a.1));
    ranked.truncate(count);
    ranked
}

#[cfg(test)]
mod tests {
    use super::*;

    fn probe(values: &[f32]) -> Vec<(String, f32)> {
        ["en", "de", "th"].iter().zip(values).map(|(c, p)| (c.to_string(), *p)).collect()
    }

    #[test]
    fn averages_the_windows_and_ranks_the_languages() {
        let ranked = rank_languages(&[probe(&[0.1, 0.9, 0.0]), probe(&[0.7, 0.3, 0.0]), probe(&[0.1, 0.8, 0.1])], 3);
        assert_eq!(ranked.iter().map(|(code, _)| code.as_str()).collect::<Vec<_>>(), ["de", "en", "th"]);
        assert!((ranked[0].1 - 2.0 / 3.0).abs() < 1e-6);
        assert!(rank_languages(&[], 3).is_empty());
    }

    #[test]
    fn runtimes_read_back_from_their_names() {
        for runtime in Runtime::ALL {
            assert_eq!(runtime.name().parse::<Runtime>(), Ok(runtime));
            assert_eq!(serde_json::to_value(runtime).unwrap(), runtime.name());
        }
        assert!("parakeet".parse::<Runtime>().is_err());
    }
}
