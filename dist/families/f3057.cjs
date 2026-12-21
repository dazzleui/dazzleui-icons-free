const {createElement}=require("react");
const {LinearMoneyTally}=require("../icons/LinearMoneyTally.cjs");
const styles={linear:LinearMoneyTally};
function Tally({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Tally=Tally;
