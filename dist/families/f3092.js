import {createElement} from "react";
import {LinearPeopleUserPenAlt1} from "../icons/LinearPeopleUserPenAlt1.js";
const styles={linear:LinearPeopleUserPenAlt1};
function UserPenAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserPenAlt1};
