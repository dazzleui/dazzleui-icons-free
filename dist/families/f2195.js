import {createElement} from "react";
import {LinearCommunicationMailOpenMinus} from "../icons/LinearCommunicationMailOpenMinus.js";
const styles={linear:LinearCommunicationMailOpenMinus};
function MailOpenMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpenMinus};
