import {createElement} from "react";
import {LinearCommunicationMailOpenArrowUp} from "../icons/LinearCommunicationMailOpenArrowUp.js";
const styles={linear:LinearCommunicationMailOpenArrowUp};
function MailOpenArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpenArrowUp};
