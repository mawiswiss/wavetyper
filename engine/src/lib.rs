#[cfg(feature = "whisper")]
pub mod audio;
pub mod model_file;
pub mod output;
pub mod peaks;
pub mod protocol;
pub mod recognizer;
#[cfg(feature = "whisper")]
pub mod recognizers;
#[cfg(feature = "whisper")]
pub mod run;
pub mod speakers;
pub mod windows;
pub mod words;

pub const RATE: usize = 16_000;
