import React, { useState } from 'react';

// 假设原有基础结构，核心修复第29行参数类型问题
const SearchInput: React.FC = () => {
  const [searchResults, setSearchResults] = useState<{ word: string; translation: string }[]>([]);

  // 示例：修复报错的核心逻辑（第29行附近）
  const handleSearch = (keyword: string) => {
    // 模拟搜索结果
    const results = [{ word: 'test', translation: '测试' }];
    setSearchResults(results);

    // 修复点2：数组转单个字符串，匹配函数参数要求
    if (results.length > 0) {
      const targetWord = results[0].word; // 提取string类型的word
      // 原报错的调用逻辑，替换为单个string参数
      submitSearch(targetWord); 
    }
  };

  // 示例搜索提交函数（匹配string参数）
  const submitSearch = (word: string) => {
    console.log('搜索：', word);
  };

  return (
    <input
      type="text"
      onChange={(e) => handleSearch(e.target.value)}
      placeholder="输入关键词搜索"
      className="search-input"
    />
  );
};

export default SearchInput;