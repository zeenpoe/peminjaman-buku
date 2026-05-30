
function tunggu(lama){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("time telah membeku");
        }, lama);
    })
}

export async function membeku(berapaLama, callback){
    await tunggu(berapaLama);
    callback();
}