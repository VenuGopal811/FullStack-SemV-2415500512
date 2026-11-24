let url = 'https://jsonplaceholder.typicode.com/posts/1';

// async function getUserID(){
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       return resolve(1);
//     }, 1000);
//   });
// }

// async function getUserDetails(id){
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       return resolve({ id: id, name: 'John Doe' });
//     }, 1000);
//   });
// }

async function test(){
  // let id = await getUserID();
  // let userDetails = await getUserDetails(id);
  // console.log(userDetails);
  let data = await fetchData(url);
  console.log(data);
}

test();

async function fetchData(url){
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      return resolve({userId: userId, id: id, title: 'Sample Title', body: 'Sample Body'});
    }, 1000);
  });
}


