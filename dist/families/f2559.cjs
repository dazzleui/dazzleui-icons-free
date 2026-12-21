const {createElement}=require("react");
const {LinearEducationLayerGroup}=require("../icons/LinearEducationLayerGroup.cjs");
const styles={linear:LinearEducationLayerGroup};
function LayerGroup({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LayerGroup=LayerGroup;
