const {createElement}=require("react");
const {LinearCommunicationAnnotation}=require("../icons/LinearCommunicationAnnotation.cjs");
const styles={linear:LinearCommunicationAnnotation};
function Annotation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Annotation=Annotation;
