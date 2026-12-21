import {createElement} from "react";
import {LinearCommunicationSendAlt1} from "../icons/LinearCommunicationSendAlt1.js";
const styles={linear:LinearCommunicationSendAlt1};
function SendAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SendAlt1};
