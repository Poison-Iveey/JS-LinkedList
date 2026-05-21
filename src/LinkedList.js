import Node from "./Node.js";

class LinkedList {
    constructor(){
        this.headNode = null;
    }

append(value) {
  const newNode = new Node(value);

  // Empty list
  if (this.headNode === null) {
    this.headNode = newNode;
    return;
  }

  // Start from head
  let current = this.headNode;

  // Traverse until last node
  while (current.nextNode !== null) {
    current = current.nextNode;
  }

  // Connect final node to new node
  current.nextNode = newNode;
}

prepend(value) {
  const newNode = new Node(value);

  newNode.nextNode = this.headNode;

  this.headNode = newNode;
}

size() { 
    let count = 0; 

    let current = this.headNode; 

    while (current !== null) { count++; 
        current = current.nextNode; } 
        return count; 
    }

head(){
    return this.headNode?.value;
}    

tail(){
    if (this.headNode === null){
        return undefined;
    }
    let current = this.headNode;
    while (current.nextNode !== null) {
        current = current.nextNode;
    }
    return current.value;
}

at(index){
    let current = this.headNode;

    let count =0;
    while (current !== null){
        if (count === index){
            return current.value;
        }
        current = current.nextNode;
        count++;
    }
    return undefined;
}

toString() {
  let current = this.headNode;

  let result = "";

  while (current !== null) {
    result += `( ${current.value} ) -> `;
    current = current.nextNode;
  }

  result += "null";

  return result;
}


}

export default LinkedList;