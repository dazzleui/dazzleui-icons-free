const {createElement}=require("react");
const {LinearEditingObjectsAlignCenterHorizontal}=require("../icons/LinearEditingObjectsAlignCenterHorizontal.cjs");
const styles={linear:LinearEditingObjectsAlignCenterHorizontal};
function ObjectsAlignCenterHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsAlignCenterHorizontal=ObjectsAlignCenterHorizontal;
