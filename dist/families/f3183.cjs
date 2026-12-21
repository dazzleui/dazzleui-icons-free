const {createElement}=require("react");
const {LinearShapesDiamond}=require("../icons/LinearShapesDiamond.cjs");
const styles={linear:LinearShapesDiamond};
function Diamond({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Diamond=Diamond;
