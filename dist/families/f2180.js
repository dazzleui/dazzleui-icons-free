import {createElement} from "react";
import {LinearCommunicationMailBookmark} from "../icons/LinearCommunicationMailBookmark.js";
const styles={linear:LinearCommunicationMailBookmark};
function MailBookmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailBookmark};
