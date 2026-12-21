const {createElement}=require("react");
const {LinearEditingObjectsAlignCenterHorizontalAlt}=require("../icons/LinearEditingObjectsAlignCenterHorizontalAlt.cjs");
const styles={linear:LinearEditingObjectsAlignCenterHorizontalAlt};
function ObjectsAlignCenterHorizontalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignCenterHorizontalAlt=ObjectsAlignCenterHorizontalAlt;
