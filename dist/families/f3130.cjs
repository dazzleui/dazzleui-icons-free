const {createElement}=require("react");
const {LinearSecurityFaceId}=require("../icons/LinearSecurityFaceId.cjs");
const styles={linear:LinearSecurityFaceId};
function FaceId({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FaceId=FaceId;
