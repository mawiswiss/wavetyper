fn main() {
    // cpal calls Core Audio functions macOS added in 14.2. Weak links keep the app starting on older systems.
    if std::env::var_os("CARGO_FEATURE_PRO").is_some() && std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("macos") {
        println!("cargo:rustc-link-arg=-Wl,-weak_framework,CoreAudio");
    }
    tauri_build::build()
}
