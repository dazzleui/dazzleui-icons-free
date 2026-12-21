const {createElement}=require("react");
const {LinearImagesImageUser}=require("../icons/LinearImagesImageUser.cjs");
const styles={linear:LinearImagesImageUser};
function ImageUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImageUser=ImageUser;
