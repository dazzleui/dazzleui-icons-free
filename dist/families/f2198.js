import {createElement} from "react";
import {LinearCommunicationMailOpen} from "../icons/LinearCommunicationMailOpen.js";
const styles={linear:LinearCommunicationMailOpen};
function MailOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpen};
