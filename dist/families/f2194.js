import {createElement} from "react";
import {LinearCommunicationMailOpenInfo} from "../icons/LinearCommunicationMailOpenInfo.js";
const styles={linear:LinearCommunicationMailOpenInfo};
function MailOpenInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpenInfo};
