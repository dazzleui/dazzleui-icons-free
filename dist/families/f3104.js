import {createElement} from "react";
import {LinearPeopleUserSearchAlt1} from "../icons/LinearPeopleUserSearchAlt1.js";
const styles={linear:LinearPeopleUserSearchAlt1};
function UserSearchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserSearchAlt1};
