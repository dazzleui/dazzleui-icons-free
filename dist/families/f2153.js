import {createElement} from "react";
import {LinearCommunicationAddressCard} from "../icons/LinearCommunicationAddressCard.js";
const styles={linear:LinearCommunicationAddressCard};
function AddressCard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AddressCard};
