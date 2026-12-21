const {createElement}=require("react");
const {LinearImagesColors}=require("../icons/LinearImagesColors.cjs");
const styles={linear:LinearImagesColors};
function Colors({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Colors=Colors;
