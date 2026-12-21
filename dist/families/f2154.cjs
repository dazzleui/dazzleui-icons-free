const {createElement}=require("react");
const {LinearCommunicationAnnotationUser}=require("../icons/LinearCommunicationAnnotationUser.cjs");
const styles={linear:LinearCommunicationAnnotationUser};
function AnnotationUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AnnotationUser=AnnotationUser;
