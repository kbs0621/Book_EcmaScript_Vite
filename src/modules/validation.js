import { stringUtils } from '../utils/helper.js';

const { isEmpty, safeTrim } = stringUtils;

// 정규식 패턴 정의
export const patterns = {
    // ISBN: 숫자 또는 하이픈, 10~13자리
    isbn: /^[0-9-]{10,13}$/,

    // 가격: 숫자만 허용
    price: /^[0-9]+$/,

    // 이메일
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};

// 에러 메시지들을 타입별로 분류하여 관리
export const messages = {
    // 필수 입력 필드가 비어있을 때 표시할 메시지들
    required: {
        title: '제목을 입력해주세요.',
        author: '저자를 입력해주세요.',
        isbn: 'isbn을 입력해주세요.',
        price: '가격을 입력해주세요.',
        publishDate: '도서 출판일을 입력해주세요.',
        description: '내용을 입력해주세요.',
        language: '언어를 입력해주세요.',
        pageCount: '페이지 수를 입력해주세요.',
        publisher: '출판사를 입력해주세요.',
        coverImageUrl: '이미지url을 입력해주세요.',
        edition: '판을 입력해주세요.'
    },
    
    // 입력 형식이 올바르지 않을 때 표시할 메시지들
    format: {
        isbn: '올바른 ISBN 형식이 아닙니다. 예: 978-1234567890',
        price: '가격은 숫자만 입력 가능합니다.'
    }
}

const validators = {
    title: (title) => {
        if (isEmpty(title)) {
            return { isValid: false, message: messages.required.title, field: 'title' };
        }
        if (safeTrim(title).length < 1) {
            return { isValid: false, message: '제목은 최소 1글자 이상이어야 합니다.', field: 'title' };
        }
        return { isValid: true };
    },

    author: (author) => {
        if (isEmpty(author)) {
            return { isValid: false, message: messages.required.author, field: 'author' };
        }
        return { isValid: true };
    },

    isbn: (isbn) => {
        if (isEmpty(isbn)) {
            return { isValid: false, message: messages.required.isbn, field: 'isbn' };
        }
        if (!patterns.isbn.test(safeTrim(isbn))) {
            return { isValid: false, message: messages.format.isbn, field: 'isbn' };
        }
        return { isValid: true };
    },

    price: (price) => {
        if (isEmpty(price)) {
            return { isValid: false, message: messages.required.price, field: 'price' };
        }
        if (!patterns.price.test(safeTrim(price))) {
            return { isValid: false, message: messages.format.price, field: 'price' };
        }
        return { isValid: true };
    },

    publishDate: (date) => {
        if (isEmpty(date)) {
            return { isValid: false, message: messages.required.publishDate, field: 'publishDate' };
        }
        return { isValid: true };
    },

    description: (desc) => {
        if (isEmpty(desc)) {
            return { isValid: false, message: messages.required.description, field: 'description' };
        }
        return { isValid: true };
    },

    language: (lang) => {
        if (isEmpty(lang)) {
            return { isValid: false, message: messages.required.language, field: 'language' };
        }
        return { isValid: true };
    },

    pageCount: (count) => {
        if (isEmpty(count)) {
            return { isValid: false, message: messages.required.pageCount, field: 'pageCount' };
        }
        return { isValid: true };
    },

    publisher: (publisher) => {
        if (isEmpty(publisher)) {
            return { isValid: false, message: messages.required.publisher, field: 'publisher' };
        }
        return { isValid: true };
    },

    coverImageUrl: (url) => {
        if (isEmpty(url)) {
            return { isValid: false, message: messages.required.coverImageUrl, field: 'coverImageUrl' };
        }
        return { isValid: true };
    },

    edition: (edition) => {
        if (isEmpty(edition)) {
            return { isValid: false, message: messages.required.edition, field: 'edition' };
        }
        return { isValid: true };
    }
};

// 메인 검증 - 전체 도서 객체 검증
export const validateBook = (book) => {
    if (!book) {
        return { isValid: false, message: '도서 데이터가 필요합니다.' };
    }

    for (const field in validators) {
        const result = validators[field](book[field]);
        if (!result.isValid) {
            return result; // 실패하면 즉시 반환
        }
    }

    return { isValid: true };
};

// 실시간 검증 함수 - 사용자가 입력하는 중에 개별 필드를 검증할 때 사용
export const validateField = (fieldName, value) => {
    // 1단계: 해당 필드명에 대응하는 검증 함수가 있는지 확인
    // validators 객체에서 fieldName에 해당하는 함수를 찾음
    const validator = validators[fieldName]
    
    // 2단계: 검증 함수가 없는 경우 (잘못된 필드명)
    if (!validator) {
        return { 
            isValid: true,  // 알 수 없는 필드는 일단 통과로 처리
            message: '알 수 없는 필드입니다.' 
        }
    }
    
    // 3단계: 해당 검증 함수 실행하여 결과 반환
    return validator(value)
}
