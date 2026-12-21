const {createElement}=require("react");
const {LinearShapesPentagon}=require("../icons/LinearShapesPentagon.cjs");
const styles={linear:LinearShapesPentagon};
function Pentagon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Pentagon=Pentagon;
