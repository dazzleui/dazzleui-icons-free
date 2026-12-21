import {createElement} from "react";
import {LinearCommunicationMailHeart} from "../icons/LinearCommunicationMailHeart.js";
const styles={linear:LinearCommunicationMailHeart};
function MailHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailHeart};
