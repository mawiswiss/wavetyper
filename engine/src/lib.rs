#[cfg(feature = "whisper")]
pub mod audio;
pub mod model_file;
pub mod output;
pub mod peaks;
#[cfg(feature = "pro")]
#[path = "../../pro/engine/mod.rs"]
pub mod pro;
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
