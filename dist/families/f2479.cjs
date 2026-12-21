const {createElement}=require("react");
const {LinearEditingObjectsAlignBottomAlt}=require("../icons/LinearEditingObjectsAlignBottomAlt.cjs");
const styles={linear:LinearEditingObjectsAlignBottomAlt};
function ObjectsAlignBottomAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignBottomAlt=ObjectsAlignBottomAlt;
