const {createElement}=require("react");
const {LinearCommunicationAddressCard}=require("../icons/LinearCommunicationAddressCard.cjs");
const styles={linear:LinearCommunicationAddressCard};
function AddressCard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AddressCard=AddressCard;
