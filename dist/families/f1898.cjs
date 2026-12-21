const {createElement}=require("react");
const {LinearAutomotiveCarSide}=require("../icons/LinearAutomotiveCarSide.cjs");
const styles={linear:LinearAutomotiveCarSide};
function CarSide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CarSide=CarSide;
