const {createElement}=require("react");
const {LinearPeopleUserSearchAlt1}=require("../icons/LinearPeopleUserSearchAlt1.cjs");
const styles={linear:LinearPeopleUserSearchAlt1};
function UserSearchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserSearchAlt1=UserSearchAlt1;
