import {createElement} from "react";
import {LinearCommunicationMailShield} from "../icons/LinearCommunicationMailShield.js";
const styles={linear:LinearCommunicationMailShield};
function MailShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailShield};
