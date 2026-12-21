const {createElement}=require("react");
const {LinearImagesImagePolaroidUser}=require("../icons/LinearImagesImagePolaroidUser.cjs");
const styles={linear:LinearImagesImagePolaroidUser};
function ImagePolaroidUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImagePolaroidUser=ImagePolaroidUser;
