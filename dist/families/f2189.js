import {createElement} from "react";
import {LinearCommunicationMailOpenAlt} from "../icons/LinearCommunicationMailOpenAlt.js";
const styles={linear:LinearCommunicationMailOpenAlt};
function MailOpenAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpenAlt};
