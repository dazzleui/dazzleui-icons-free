const {createElement}=require("react");
const {LinearPeopleBookUser}=require("../icons/LinearPeopleBookUser.cjs");
const styles={linear:LinearPeopleBookUser};
function BookUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BookUser=BookUser;
