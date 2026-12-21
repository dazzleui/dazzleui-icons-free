const {createElement}=require("react");
const {LinearBusinessSquarePhoneFlip}=require("../icons/LinearBusinessSquarePhoneFlip.cjs");
const styles={linear:LinearBusinessSquarePhoneFlip};
function SquarePhoneFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquarePhoneFlip=SquarePhoneFlip;
