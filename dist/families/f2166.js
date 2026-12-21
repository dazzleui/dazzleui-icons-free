import {createElement} from "react";
import {LinearCommunicationInboxHeart} from "../icons/LinearCommunicationInboxHeart.js";
const styles={linear:LinearCommunicationInboxHeart};
function InboxHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxHeart};
