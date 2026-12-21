const {createElement}=require("react");
const {LinearSpinnersAsterisk}=require("../icons/LinearSpinnersAsterisk.cjs");
const styles={linear:LinearSpinnersAsterisk};
function SpinnersAsterisk({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SpinnersAsterisk=SpinnersAsterisk;
