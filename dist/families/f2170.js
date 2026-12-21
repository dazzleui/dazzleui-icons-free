import {createElement} from "react";
import {LinearCommunicationInboxStar} from "../icons/LinearCommunicationInboxStar.js";
const styles={linear:LinearCommunicationInboxStar};
function InboxStar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxStar};
