const {createElement}=require("react");
const {LinearCommunicationAddressBook}=require("../icons/LinearCommunicationAddressBook.cjs");
const styles={linear:LinearCommunicationAddressBook};
function AddressBook({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AddressBook=AddressBook;
