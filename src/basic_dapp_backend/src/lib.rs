use ic_cdk::export::candid::{CandidType, Deserialize};
use ic_cdk_macros::*;

#[derive(Clone, CandidType, Deserialize)]
struct Item { id: u64, content: String }

static mut STORE: Vec<Item> = Vec::new();
static mut NEXT_ID: u64 = 1;

#[update]
fn create(content: String) -> u64 {
    let id = unsafe { NEXT_ID };
    unsafe { STORE.push(Item { id, content }); NEXT_ID += 1; }
    id
}

#[query]
fn read_all() -> Vec<Item> {
    unsafe { STORE.clone() }
}

#[update]
fn update_item(id: u64, new_content: String) -> bool {
    unsafe {
        if let Some(it) = STORE.iter_mut().find(|it| it.id == id) {
            it.content = new_content;
            true
        } else { false }
    }
}

#[update]
fn delete_item(id: u64) -> bool {
    unsafe {
        let before = STORE.len();
        STORE.retain(|it| it.id != id);
        STORE.len() != before
    }
}