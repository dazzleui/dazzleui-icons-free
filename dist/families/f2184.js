import {createElement} from "react";
import {LinearCommunicationMailInfo} from "../icons/LinearCommunicationMailInfo.js";
const styles={linear:LinearCommunicationMailInfo};
function MailInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailInfo};
