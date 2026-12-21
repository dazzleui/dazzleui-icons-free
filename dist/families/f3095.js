import {createElement} from "react";
import {LinearPeopleUserPlusAlt1} from "../icons/LinearPeopleUserPlusAlt1.js";
const styles={linear:LinearPeopleUserPlusAlt1};
function UserPlusAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserPlusAlt1};
