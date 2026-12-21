const {createElement}=require("react");
const {LinearShapesCubeAlt1}=require("../icons/LinearShapesCubeAlt1.cjs");
const styles={linear:LinearShapesCubeAlt1};
function CubeAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CubeAlt1=CubeAlt1;
