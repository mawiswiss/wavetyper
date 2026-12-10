use std::path::Path;
use std::sync::Arc;
use std::sync::atomic::AtomicBool;

use anyhow::Result;

use crate::recognizer::{Recognizer, Runtime};

pub mod whisper;

pub struct Settings {
    pub threads: usize,
    pub use_gpu: bool,
    /// Once set, the runtime gives up on the line it is working on.
    pub stop: Arc<AtomicBool>,
    pub whisper: whisper::Decoding,
}

/// Calls `starting_device` before the GPU or CPU backend starts.
pub fn load(runtime: Runtime, model: &Path, settings: Settings, starting_device: &mut dyn FnMut()) -> Result<Box<dyn Recognizer>> {
    match runtime {
        Runtime::Whisper => Ok(Box::new(whisper::Engine::load(model, settings.threads, settings.use_gpu, settings.whisper, settings.stop, starting_device)?)),
    }
}

pub fn languages(runtime: Runtime) -> Vec<(String, String)> {
    match runtime {
        Runtime::Whisper => whisper::languages(),
    }
}
