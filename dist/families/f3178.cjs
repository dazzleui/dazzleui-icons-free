const {createElement}=require("react");
const {LinearShapesCubeAlt2}=require("../icons/LinearShapesCubeAlt2.cjs");
const styles={linear:LinearShapesCubeAlt2};
function CubeAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CubeAlt2=CubeAlt2;
