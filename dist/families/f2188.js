import {createElement} from "react";
import {LinearCommunicationMailOpenAlt1} from "../icons/LinearCommunicationMailOpenAlt1.js";
const styles={linear:LinearCommunicationMailOpenAlt1};
function MailOpenAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpenAlt1};
