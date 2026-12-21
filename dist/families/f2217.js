import {createElement} from "react";
import {LinearCommunicationMessageCircleHeart} from "../icons/LinearCommunicationMessageCircleHeart.js";
const styles={linear:LinearCommunicationMessageCircleHeart};
function MessageCircleHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleHeart};
