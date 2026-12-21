const {createElement}=require("react");
const {LinearRestaurantMugSauser}=require("../icons/LinearRestaurantMugSauser.cjs");
const styles={linear:LinearRestaurantMugSauser};
function MugSauser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MugSauser=MugSauser;
