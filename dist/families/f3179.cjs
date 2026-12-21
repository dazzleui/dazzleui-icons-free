const {createElement}=require("react");
const {LinearShapesCubeAlt}=require("../icons/LinearShapesCubeAlt.cjs");
const styles={linear:LinearShapesCubeAlt};
function CubeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CubeAlt=CubeAlt;
