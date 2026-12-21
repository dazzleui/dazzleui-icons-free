import {createElement} from "react";
import {LinearCommunicationMessageSquareHeart} from "../icons/LinearCommunicationMessageSquareHeart.js";
const styles={linear:LinearCommunicationMessageSquareHeart};
function MessageSquareHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareHeart};
