async function getUserID(){
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      return resolve(1);
    }, 1000);
  });
}

async function getUserDetails(id){
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      return resolve({ id: id, name: 'John Doe' });
    }, 1000);
  });
}

async function test(){
  let id = await getUserID();
  let userDetails = await getUserDetails(id);
  console.log(userDetails);
}

test();