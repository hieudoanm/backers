//! Embeds the build timestamp so `open-base --version` can report it.

fn main() {
    let now = chrono::Utc::now();
    println!(
        "cargo:rustc-env=OPEN_BASE_BUILD_TIME={}",
        now.format("%Y.%m.%d.%H.%M.%S")
    );
}
