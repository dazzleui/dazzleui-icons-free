import {createElement} from "react";
import {LinearCommunicationMailRefresh} from "../icons/LinearCommunicationMailRefresh.js";
const styles={linear:LinearCommunicationMailRefresh};
function MailRefresh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailRefresh};
