const {createElement}=require("react");
const {LinearSpinnersArrowSpin}=require("../icons/LinearSpinnersArrowSpin.cjs");
const styles={linear:LinearSpinnersArrowSpin};
function ArrowSpin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSpin=ArrowSpin;
