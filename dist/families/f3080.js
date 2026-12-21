import {createElement} from "react";
import {LinearPeopleUserBlockAlt1} from "../icons/LinearPeopleUserBlockAlt1.js";
const styles={linear:LinearPeopleUserBlockAlt1};
function UserBlockAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserBlockAlt1};
