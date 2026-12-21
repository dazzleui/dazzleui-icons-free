import {createElement} from "react";
import {LinearCommunicationMailMinus} from "../icons/LinearCommunicationMailMinus.js";
const styles={linear:LinearCommunicationMailMinus};
function MailMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailMinus};
