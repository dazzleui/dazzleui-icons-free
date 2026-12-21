import {createElement} from "react";
import {LinearCommunicationMailAlt2} from "../icons/LinearCommunicationMailAlt2.js";
const styles={linear:LinearCommunicationMailAlt2};
function MailAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailAlt2};
