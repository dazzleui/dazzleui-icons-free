const {createElement}=require("react");
const {LinearPeoplePollPeople}=require("../icons/LinearPeoplePollPeople.cjs");
const styles={linear:LinearPeoplePollPeople};
function PollPeople({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PollPeople=PollPeople;
